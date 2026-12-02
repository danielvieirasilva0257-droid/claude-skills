# Whisper (whisper.cpp, MIT) for the "Tempo pela IA" option. CPU only, arm64.
cmake_minimum_required(VERSION 3.22)
project(ldwhisper C CXX)
set(CMAKE_CXX_STANDARD 17)
set(W ${CMAKE_CURRENT_SOURCE_DIR}/whisper)

set(BUILD_SHARED_LIBS OFF CACHE BOOL "" FORCE)
set(GGML_OPENMP OFF CACHE BOOL "" FORCE)
set(GGML_NATIVE OFF CACHE BOOL "" FORCE)
set(GGML_BACKEND_DL OFF CACHE BOOL "" FORCE)
set(GGML_BUILD_TESTS OFF CACHE BOOL "" FORCE)
set(GGML_BUILD_EXAMPLES OFF CACHE BOOL "" FORCE)
add_subdirectory(${W}/ggml ggml)

add_library(ldwhisper SHARED
    ${W}/src/whisper.cpp
    ${W}/src/aneforge/whisper-aneforge.cpp
    ld_words.cpp
    ld_jni.cpp)
target_include_directories(ldwhisper PRIVATE ${W}/include ${W}/src ${W}/ggml/include ${CMAKE_CURRENT_SOURCE_DIR})
target_compile_definitions(ldwhisper PRIVATE WHISPER_VERSION="vendored")
target_compile_options(ldwhisper PRIVATE -O3 -fvisibility=hidden -ffunction-sections -fdata-sections)
target_link_options(ldwhisper PRIVATE -Wl,--gc-sections -Wl,--exclude-libs,ALL)
find_library(LOG_LIB log)
target_link_libraries(ldwhisper ggml ${LOG_LIB} android)
