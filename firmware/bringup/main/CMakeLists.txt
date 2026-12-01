idf_component_register(
    SRCS "main.c" "rtc.c" "maquina.c" "autotune.c" "hal_real.c" "hal_sim.c" "ultra.c" "ads.c" "sd.c" "max.c"
    INCLUDE_DIRS "."
    EMBED_TXTFILES "index.html"
    EMBED_FILES "icones/manifest.webmanifest" "icones/icone-180.png" "icones/icone-192.png" "icones/icone-512.png"
)
