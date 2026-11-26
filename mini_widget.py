"""Native WinForms Micro Edge-Dock & Floating Capsule for SafoSweep.

Runs on the WinForms UI thread alongside pywebview with zero extra WebView2
processes (saves ~100 MB RAM, never shows a black WebView2 surface, and
strictly respects exact 26x64 / 40x40 / 48x176 dimensions + ShowInTaskbar=False).
"""

import ctypes
import threading
from pathlib import Path

import psutil
import cleaner

EDGE_W, EDGE_H = 24, 62
DOT_W, DOT_H = 40, 40
VERT_W, VERT_H = 48, 176


def _apply_toolwindow_style(hwnd: int) -> None:
    try:
        user32 = ctypes.windll.user32
        GWL_EXSTYLE = -20
        WS_EX_TOOLWINDOW = 0x00000080
        WS_EX_APPWINDOW = 0x00040000
        get_long = getattr(user32, "GetWindowLongPtrW", user32.GetWindowLongW)
        set_long = getattr(user32, "SetWindowLongPtrW", user32.SetWindowLongW)
        get_long.argtypes = [ctypes.c_void_p, ctypes.c_int]
        get_long.restype = ctypes.c_longlong
        set_long.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_longlong]
        set_long.restype = ctypes.c_longlong
        st = get_long(hwnd, GWL_EXSTYLE)
        new_st = (st | WS_EX_TOOLWINDOW) & ~WS_EX_APPWINDOW
        if new_st != st:
            set_long(hwnd, GWL_EXSTYLE, new_st)
    except Exception:
        pass


class NativeMiniCapsule:
    def __init__(self, assets_dir: Path, on_expand_main):
        self.assets_dir = assets_dir
        self.on_expand_main = on_expand_main
        self.form = None
        self.base_mode = cleaner.load_settings().get("mini_widget_mode", "edge")
        if self.base_mode not in ("edge", "dot"):
            self.base_mode = "edge"
        self.expanded = False
        self.side = "right"
        self.cleaning = False
        self.status_text = None
        self.ram_pct = int(round(psutil.virtual_memory().percent))

        self.sw = ctypes.windll.user32.GetSystemMetrics(0) or 1920
        self.sh = ctypes.windll.user32.GetSystemMetrics(1) or 1080
        self.y = int(self.sh * 0.42)
        self.x = (self.sw - EDGE_W) if self.base_mode == "edge" else (self.sw - 58)

        self._dragging = False
        self._moved = 0
        self._drag_start_cursor = (0, 0)
        self._drag_start_form = (0, 0)
        self._hover_btn = None
        self._collapse_timer = None
        self._ram_timer = None
        self._bitmaps = {}

    def _theme_colors(self):
        from System.Drawing import Color

        t = cleaner.load_settings().get("theme", "dark")
        if t == "emerald":
            return Color.FromArgb(10, 22, 18), Color.FromArgb(16, 185, 129), Color.FromArgb(52, 211, 153), Color.FromArgb(236, 253, 245)
        if t == "gray":
            return Color.FromArgb(20, 24, 32), Color.FromArgb(100, 116, 139), Color.FromArgb(203, 213, 225), Color.FromArgb(241, 245, 249)
        if t == "light":
            return Color.FromArgb(255, 255, 255), Color.FromArgb(234, 88, 12), Color.FromArgb(194, 65, 12), Color.FromArgb(15, 23, 42)
        return Color.FromArgb(15, 15, 24), Color.FromArgb(255, 85, 0), Color.FromArgb(255, 176, 0), Color.FromArgb(248, 250, 252)

    def _get_bitmap(self, name: str):
        if name in self._bitmaps:
            return self._bitmaps[name]
        from System.Drawing import Bitmap

        p = self.assets_dir / name
        if p.exists():
            bmp = Bitmap(str(p))
            self._bitmaps[name] = bmp
            return bmp
        return None

    def create_on_ui_thread(self, host_form):
        from System import Action

        def _build():
            import System.Windows.Forms as WinForms
            from System.Drawing import Size, Point

            f = WinForms.Form()
            f.Text = "SafoSweep Mini"
            f.FormBorderStyle = getattr(WinForms.FormBorderStyle, "None")
            f.ShowInTaskbar = False
            f.TopMost = True
            f.StartPosition = WinForms.FormStartPosition.Manual
            f.MinimumSize = Size(16, 24)
            f.SetStyle(
                WinForms.ControlStyles.AllPaintingInWmPaint
                | WinForms.ControlStyles.UserPaint
                | WinForms.ControlStyles.OptimizedDoubleBuffer,
                True,
            )
            f.Paint += self._on_paint
            f.MouseDown += self._on_mouse_down
            f.MouseMove += self._on_mouse_move
            f.MouseUp += self._on_mouse_up
            f.MouseLeave += self._on_mouse_leave

            self.form = f
            self._apply_geometry()
            f.Show()
            _apply_toolwindow_style(int(f.Handle.ToInt64()))

            t = WinForms.Timer()
            t.Interval = 3500
            t.Tick += self._on_ram_tick
            t.Start()
            self._ram_timer = t

        if getattr(host_form, "InvokeRequired", False):
            host_form.BeginInvoke(Action(_build))
        else:
            _build()

    def show_capsule(self):
        if self.form is None:
            return
        from System import Action

        def _do():
            self.expanded = False
            self._apply_geometry()
            self.form.Show()
            _apply_toolwindow_style(int(self.form.Handle.ToInt64()))

        if self.form.InvokeRequired:
            self.form.BeginInvoke(Action(_do))
        else:
            _do()

    def _on_ram_tick(self, _sender, _args):
        if self.cleaning:
            return
        try:
            self.ram_pct = int(round(psutil.virtual_memory().percent))
            if self.form is not None and self.form.Visible:
                self.form.Invalidate()
        except Exception:
            pass

    def _reset_auto_tuck(self):
        if self._collapse_timer is not None:
            self._collapse_timer.cancel()
            self._collapse_timer = None
        if self.expanded and not self.cleaning:
            def _tuck():
                if self.form is None:
                    return
                from System import Action

                def _do():
                    if self.expanded and not self.cleaning:
                        self.expanded = False
                        self._apply_geometry()
                try:
                    self.form.BeginInvoke(Action(_do))
                except Exception:
                    pass

            self._collapse_timer = threading.Timer(5.0, _tuck)
            self._collapse_timer.daemon = True
            self._collapse_timer.start()

    def _apply_geometry(self):
        if self.form is None:
            return
        from System.Drawing import Size, Point

        self.y = max(24, min(self.sh - VERT_H - 24, int(self.y)))
        if self.expanded:
            w, h = VERT_W, VERT_H
            if self.base_mode == "edge":
                x = (self.sw - VERT_W) if self.side == "right" else 0
            else:
                x = max(6, min(self.sw - VERT_W - 6, int(self.x)))
        elif self.base_mode == "edge":
            w, h = EDGE_W, EDGE_H
            x = (self.sw - EDGE_W) if self.side == "right" else 0
            self.x = x
        else:
            w, h = DOT_W, DOT_H
            x = max(4, min(self.sw - DOT_W - 4, int(self.x)))
            self.x = x

        self.form.Size = Size(w, h)
        self.form.Location = Point(x, self.y)
        self._update_window_region(w, h)
        self.form.Invalidate()

    @staticmethod
    def _rounded_path(x: float, y: float, w: float, h: float, r: float):
        from System.Drawing.Drawing2D import GraphicsPath

        path = GraphicsPath()
        d = min(r * 2.0, w, h)
        if d <= 1:
            from System.Drawing import RectangleF

            path.AddRectangle(RectangleF(x, y, w, h))
            return path
        path.AddArc(x, y, d, d, 180, 90)
        path.AddArc(x + w - d, y, d, d, 270, 90)
        path.AddArc(x + w - d, y + h - d, d, d, 0, 90)
        path.AddArc(x, y + h - d, d, d, 90, 90)
        path.CloseFigure()
        return path

    def _update_window_region(self, w: int, h: int) -> None:
        if self.form is None:
            return
        from System.Drawing import Region

        old_reg = self.form.Region
        if not self.expanded and self.base_mode == "dot":
            p = self._rounded_path(0, 0, w, h, 8)
        elif self.expanded:
            p = self._rounded_path(0, 0, w, h, 7)
        else:
            p = self._rounded_path(0, 0, w, h, 6)
        self.form.Region = Region(p)
        p.Dispose()
        if old_reg is not None:
            old_reg.Dispose()

    @staticmethod
    def _make_round_pen(color, width: float):
        from System.Drawing import Pen
        from System.Drawing.Drawing2D import LineCap, LineJoin

        pen = Pen(color, width)
        pen.StartCap = LineCap.Round
        pen.EndCap = LineCap.Round
        pen.LineJoin = LineJoin.Round
        return pen

    def _draw_vector_zap(self, g, cx: float, cy: float, color) -> None:
        from System.Drawing import PointF, SolidBrush
        from System.Drawing.Drawing2D import GraphicsPath

        pts = [
            PointF(cx + 1.0, cy - 6.0),
            PointF(cx - 4.0, cy + 0.6),
            PointF(cx - 0.4, cy + 0.6),
            PointF(cx - 1.4, cy + 6.0),
            PointF(cx + 4.0, cy - 0.6),
            PointF(cx + 0.4, cy - 0.6),
        ]
        path = GraphicsPath()
        path.AddPolygon(pts)
        br = SolidBrush(color)
        g.FillPath(br, path)
        br.Dispose()
        path.Dispose()

    def _draw_vector_mode(self, g, cx: float, cy: float, color) -> None:
        from System.Drawing import SolidBrush

        pen = self._make_round_pen(color, 1.4)
        if self.base_mode == "edge":
            # Target is Floating Mini Box: clean rounded square + center dot
            box = self._rounded_path(cx - 4.5, cy - 4.5, 9.0, 9.0, 2.2)
            g.DrawPath(pen, box)
            box.Dispose()
            br = SolidBrush(color)
            g.FillEllipse(br, cx - 1.5, cy - 1.5, 3.0, 3.0)
            br.Dispose()
        else:
            # Target is Edge Dock: mini screen frame with docked bar
            box = self._rounded_path(cx - 5.0, cy - 4.0, 10.0, 8.0, 1.8)
            g.DrawPath(pen, box)
            box.Dispose()
            bar_x = cx + 2.4 if self.side == "right" else cx - 2.4
            g.DrawLine(pen, bar_x, cy - 2.0, bar_x, cy + 2.0)
        pen.Dispose()

    def _draw_vector_expand(self, g, cx: float, cy: float, color) -> None:
        from System.Drawing import PointF

        pen = self._make_round_pen(color, 1.4)
        arc_path = self._rounded_path(cx - 4.5, cy - 3.5, 8.0, 8.0, 1.8)
        g.DrawPath(pen, arc_path)
        arc_path.Dispose()
        g.DrawLine(pen, cx - 0.5, cy + 0.5, cx + 4.5, cy - 4.5)
        head = [
            PointF(cx + 1.2, cy - 4.5),
            PointF(cx + 4.5, cy - 4.5),
            PointF(cx + 4.5, cy - 1.2),
        ]
        g.DrawLines(pen, head)
        pen.Dispose()

    def _draw_vector_tuck(self, g, cx: float, cy: float, color) -> None:
        from System.Drawing import PointF

        pen = self._make_round_pen(color, 1.45)
        d = 1.0 if self.side == "right" else -1.0
        for offset in (-2.0 * d, 1.5 * d):
            pts = [
                PointF(cx + offset - 1.8 * d, cy - 3.0),
                PointF(cx + offset + 1.5 * d, cy),
                PointF(cx + offset - 1.8 * d, cy + 3.0),
            ]
            g.DrawLines(pen, pts)
        pen.Dispose()

    def _on_paint(self, sender, e):
        from System.Drawing import Color, Pen, SolidBrush, Font, FontStyle, RectangleF, PointF, StringFormat, StringAlignment
        from System.Drawing.Drawing2D import SmoothingMode, LinearGradientBrush, LineCap

        g = e.Graphics
        g.SmoothingMode = SmoothingMode.AntiAlias
        w = sender.Width
        h = sender.Height
        bg_col, acc1, acc2, txt_col = self._theme_colors()

        g.Clear(bg_col)

        if not self.expanded and self.base_mode == "edge":
            outer = self._rounded_path(1, 1, w - 3, h - 3, 5)
            border_pen = Pen(acc1, 1.5)
            g.DrawPath(border_pen, outer)
            border_pen.Dispose()
            outer.Dispose()

            # Sleek glowing accent pill bar + crisp medium chevron
            bar_x = (w - 6.5) if self.side == "right" else 3.0
            bar_path = self._rounded_path(bar_x, 13, 3.5, h - 26, 1.5)
            bar_brush = LinearGradientBrush(RectangleF(0, 0, w, h), acc1, acc2, 90.0)
            g.FillPath(bar_brush, bar_path)
            bar_brush.Dispose()
            bar_path.Dispose()

            chev_pen = self._make_round_pen(acc2, 1.6)
            cx = (w - 13.0) if self.side == "right" else 13.0
            cy = h / 2.0
            dx = -2.4 if self.side == "right" else 2.4
            pts = [
                PointF(cx - dx, cy - 3.8),
                PointF(cx + dx, cy),
                PointF(cx - dx, cy + 3.8),
            ]
            g.DrawLines(chev_pen, pts)
            chev_pen.Dispose()
            return

        if not self.expanded and self.base_mode == "dot":
            # Micro 40x40 rounded-square badge: subtle border + RAM arc + pixel Safo
            box_path = self._rounded_path(1, 1, w - 3, h - 3, 7)
            box_pen = Pen(acc1, 1.5)
            g.DrawPath(box_pen, box_path)
            box_pen.Dispose()
            box_path.Dispose()

            track_pen = Pen(Color.FromArgb(65, 148, 163, 184), 2.2)
            arc_pen = Pen(acc2, 2.2)
            arc_pen.StartCap = LineCap.Round
            arc_pen.EndCap = LineCap.Round
            g.DrawArc(track_pen, 5.0, 5.0, w - 11.0, h - 11.0, 0, 360)
            sweep = max(12, int(360 * min(100, self.ram_pct) / 100))
            g.DrawArc(arc_pen, 5.0, 5.0, w - 11.0, h - 11.0, -90, sweep)
            track_pen.Dispose()
            arc_pen.Dispose()

            bmp = self._get_bitmap("safo_idle.png")
            if bmp is not None:
                g.DrawImage(bmp, 10, 10, w - 20, h - 20)
            return

        # Expanded Vertical Dock (48 x 176)
        dock_path = self._rounded_path(1, 1, w - 3, h - 3, 6)
        dock_pen = Pen(acc1, 1.5)
        g.DrawPath(dock_pen, dock_path)
        dock_pen.Dispose()
        dock_path.Dispose()

        # 1. Top: Pixel Safo + RAM% (y: 4..50)
        sprite_name = "safo_sweep.png" if self.cleaning else ("safo_victory.png" if self.status_text else "safo_idle.png")
        bmp = self._get_bitmap(sprite_name)
        if bmp is not None:
            g.DrawImage(bmp, 11, 5, 26, 26)

        fnt_sm = Font("Consolas", 8.5, FontStyle.Bold)
        lbl = self.status_text if self.status_text else f"{self.ram_pct}%"
        lbl_col = Color.FromArgb(34, 197, 94) if self.status_text else acc2
        br_lbl = SolidBrush(lbl_col)
        sf = StringFormat()
        sf.Alignment = StringAlignment.Center
        g.DrawString(lbl, fnt_sm, br_lbl, RectangleF(0, 33, w, 16), sf)
        fnt_sm.Dispose()
        br_lbl.Dispose()

        # 2. Zap Button (y: 52..82) — Soft rounded button + medium vector lightning bolt
        zap_path = self._rounded_path(7, 52, 34, 30, 6)
        zap_brush = LinearGradientBrush(RectangleF(7, 52, 34, 30), acc1, acc2, 45.0)
        g.FillPath(zap_brush, zap_path)
        if self._hover_btn == "zap":
            hi_pen = Pen(Color.FromArgb(180, 255, 255, 255), 1.2)
            g.DrawPath(hi_pen, zap_path)
            hi_pen.Dispose()
        zap_brush.Dispose()
        zap_path.Dispose()
        self._draw_vector_zap(g, 24.0, 67.0, Color.White)

        # 3-5. Secondary Glass Buttons with crisp medium vector icons
        buttons = [
            ("mode", 88, 24, self._draw_vector_mode),
            ("open", 117, 24, self._draw_vector_expand),
            ("tuck", 146, 22, self._draw_vector_tuck),
        ]
        for key, by, bh, draw_fn in buttons:
            hovered = self._hover_btn == key
            fill_alpha = 72 if hovered else 34
            border_alpha = 160 if hovered else 75
            btn_br = SolidBrush(Color.FromArgb(fill_alpha, 148, 163, 184))
            btn_pen = Pen(acc2 if hovered else Color.FromArgb(border_alpha, 148, 163, 184), 1.0)
            bp = self._rounded_path(8, by, 32, bh, 5)
            g.FillPath(btn_br, bp)
            g.DrawPath(btn_pen, bp)
            bp.Dispose()
            btn_br.Dispose()
            btn_pen.Dispose()
            draw_fn(g, 24.0, by + bh / 2.0, acc2 if hovered else txt_col)

    def _on_mouse_down(self, _sender, e):
        import System.Windows.Forms as WinForms

        pos = WinForms.Cursor.Position
        self._dragging = True
        self._moved = 0
        self._drag_start_cursor = (pos.X, pos.Y)
        self._drag_start_form = (self.form.Location.X, self.form.Location.Y)
        self._reset_auto_tuck()

    def _on_mouse_leave(self, _sender, _e):
        if self._hover_btn is not None and self.form is not None:
            self._hover_btn = None
            self.form.Invalidate()

    def _on_mouse_move(self, _sender, e):
        import System.Windows.Forms as WinForms

        if not self._dragging or self.form is None:
            if self.form is not None and self.expanded:
                y = e.Y
                new_hover = None
                if 52 <= y <= 82:
                    new_hover = "zap"
                elif 88 <= y <= 112:
                    new_hover = "mode"
                elif 117 <= y <= 141:
                    new_hover = "open"
                elif 146 <= y <= 168:
                    new_hover = "tuck"
                if new_hover != self._hover_btn:
                    self._hover_btn = new_hover
                    self.form.Cursor = WinForms.Cursors.Hand if new_hover else WinForms.Cursors.Default
                    self.form.Invalidate()
            return
        import System.Windows.Forms as WinForms
        from System.Drawing import Point

        pos = WinForms.Cursor.Position
        dx = pos.X - self._drag_start_cursor[0]
        dy = pos.Y - self._drag_start_cursor[1]
        self._moved = abs(dx) + abs(dy)
        if self._moved < 4:
            return

        nx = max(0, min(self.sw - self.form.Width, self._drag_start_form[0] + dx))
        ny = max(24, min(self.sh - self.form.Height - 24, self._drag_start_form[1] + dy))
        self.x = nx
        self.y = ny

        if not self.expanded:
            if nx >= self.sw - 42:
                self.side = "right"
                self.base_mode = "edge"
                self._apply_geometry()
                return
            if nx <= 18:
                self.side = "left"
                self.base_mode = "edge"
                self._apply_geometry()
                return
            if self.base_mode == "edge" and (26 < nx < self.sw - 50):
                self.base_mode = "dot"
                self._apply_geometry()
                return

        self.form.Location = Point(nx, ny)

    def _on_mouse_up(self, _sender, e):
        if not self._dragging:
            return
        self._dragging = False
        if self._moved >= 5:
            cleaner.save_settings({"mini_widget_mode": self.base_mode})
            return

        if not self.expanded:
            self.expanded = True
            self._apply_geometry()
            self._reset_auto_tuck()
            return

        # Hit-test vertical dock buttons
        y = e.Y
        if 52 <= y <= 82:
            self._trigger_quick_sweep()
        elif 88 <= y <= 112:
            self.base_mode = "dot" if self.base_mode == "edge" else "edge"
            if self.base_mode == "dot":
                self.x = (self.sw - 64) if self.side == "right" else 24
            cleaner.save_settings({"mini_widget_mode": self.base_mode})
            self.expanded = False
            self._apply_geometry()
        elif 117 <= y <= 141:
            self.expanded = False
            self._apply_geometry()
            self.on_expand_main()
        elif 146 <= y <= 168:
            self.expanded = False
            self._apply_geometry()

    def _trigger_quick_sweep(self):
        if self.cleaning:
            return
        self.cleaning = True
        self.status_text = "..."
        self.form.Invalidate()

        def _work():
            res = cleaner.quick_sweep_and_boost()
            from System import Action

            def _done():
                self.cleaning = False
                self.ram_pct = int(round(res["ram_after_percent"]))
                self.status_text = f"+{res['combined_formatted'].replace(' ', '')}"
                self.form.Invalidate()

                def _reset():
                    def _r2():
                        self.status_text = None
                        self.expanded = False
                        self._apply_geometry()
                    try:
                        self.form.BeginInvoke(Action(_r2))
                    except Exception:
                        pass

                t = threading.Timer(2.0, _reset)
                t.daemon = True
                t.start()

            try:
                self.form.BeginInvoke(Action(_done))
            except Exception:
                self.cleaning = False

        threading.Thread(target=_work, daemon=True).start()
