import bpy, time
bpy.ops.wm.open_mainfile(filepath="/home/claude/arm3d/robotic_arm.blend")
s = bpy.context.scene; r = s.render
r.engine = 'CYCLES'; s.cycles.device = 'CPU'
s.cycles.samples = 10; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = 0.05
s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'
s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 2; s.cycles.glossy_bounces = 2; s.cycles.transmission_bounces = 0
r.use_persistent_data = True
r.resolution_x, r.resolution_y, r.resolution_percentage = 960, 540, 100
r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 92
r.filepath = "/home/claude/arm3d/frames/f_"
s.frame_start, s.frame_end = 1, 500
bpy.ops.render.render(animation=True)
print("DONE")
