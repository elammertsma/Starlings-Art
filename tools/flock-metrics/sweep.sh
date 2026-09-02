#!/bin/bash
# usage: sweep.sh <birds> <lanes> <settle> <sample> variant1 variant2 ...
# Runs the variants in parallel lanes and writes results/b<birds>/<variant>/ plus results/logs/.
cd "$(dirname "$0")"
BIRDS=$1; LANES=$2; SETTLE=$3; SAMPLE=$4; shift 4
mkdir -p results/logs
printf '%s\n' "$@" | xargs -P "$LANES" -I{} bash -c "node run.mjs --variant {} --birds $BIRDS --width 1280 --height 800 --settle $SETTLE --sample $SAMPLE --every 2 --shots 2 --out results/b${BIRDS}/{} > results/logs/b${BIRDS}_{}.log 2>&1; echo 'finished {}'"
echo SWEEP_DONE
