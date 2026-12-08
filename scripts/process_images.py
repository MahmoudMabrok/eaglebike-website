from PIL import Image, ImageDraw
import os

SRC = "/agent/uploads-extract/images"
DST = "/agent/repos/tmp-9d03c66eafeb8b28/assets/images"
SKIP_PREFIX = ("01_", "18_", "23_")
SKIP_FILES = {"03_MBP_NZ250_postview_screenshot.png"}
MAX_W = 900


def crop_mobile_post(im: Image.Image) -> Image.Image:
    w, h = im.size
    if w > 1000:
        left = int(w * 0.22)
        top = int(h * 0.08)
        right = int(w * 0.78)
        bottom = int(h * 0.92)
        return im.crop((left, top, right, bottom))
    left = int(w * 0.13) if w > 600 else int(w * 0.11)
    top = int(h * 0.02)
    right = w - int(w * 0.02)
    bottom = h - int(h * 0.03)
    return im.crop((left, top, right, bottom))


def crop_reel(im: Image.Image) -> Image.Image:
    w, h = im.size
    top = int(h * 0.08)
    bottom = h - int(h * 0.14)
    return im.crop((0, top, w, bottom))


def save_web(im: Image.Image, base: str) -> None:
    if im.width > MAX_W:
        ratio = MAX_W / im.width
        im = im.resize((MAX_W, int(im.height * ratio)), Image.Resampling.LANCZOS)
    safe = base.replace(" ", "_").lower()
    im.save(os.path.join(DST, safe + ".webp"), "WEBP", quality=82, method=6)
    im.save(os.path.join(DST, safe + ".jpg"), "JPEG", quality=85, optimize=True)
    print("ok", safe, im.size)


def main() -> None:
    os.makedirs(DST, exist_ok=True)
    for fname in sorted(os.listdir(SRC)):
        if not fname.endswith(".png") or fname in SKIP_FILES:
            continue
        if fname.startswith(SKIP_PREFIX):
            print("skip", fname)
            continue
        im = Image.open(os.path.join(SRC, fname)).convert("RGB")
        if "reel_" in fname:
            im = crop_reel(im)
        else:
            im = crop_mobile_post(im)
        base = os.path.splitext(fname)[0]
        save_web(im, base)

    ph = Image.new("RGB", (592, 800), (15, 23, 42))
    d = ImageDraw.Draw(ph)
    d.rectangle([40, 280, 552, 520], outline=(234, 88, 12), width=4)
    d.text((72, 340), "Eagle Bike", fill=(255, 255, 255))
    d.text((72, 400), "الجديد شديد", fill=(250, 204, 21))
    save_web(ph, "reel_1445118544000462_placeholder")


if __name__ == "__main__":
    main()