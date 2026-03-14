import sys
import os
import glob
from PIL import Image

def process_rembg(files):
    from rembg import remove
    for file in files:
        print(f"Processing {file} with rembg...")
        try:
            input_image = Image.open(file)
            output_image = remove(input_image)
            output_image.save(file)
            print(f"Saved {file}")
        except Exception as e:
            print(f"Error processing {file}: {e}")

def process_pil_fallback(files):
    for file in files:
        print(f"Processing {file} with PIL fallback...")
        try:
            img = Image.open(file).convert("RGBA")
            datas = img.getdata()
            
            # Assuming top-left pixel is the background color
            bg_color = datas[0]
            
            new_data = []
            threshold = 30 # tolerance
            for item in datas:
                # check if pixel is close to background color
                if (abs(item[0] - bg_color[0]) < threshold and 
                    abs(item[1] - bg_color[1]) < threshold and 
                    abs(item[2] - bg_color[2]) < threshold):
                    new_data.append((255, 255, 255, 0)) # make transparent
                else:
                    new_data.append(item)
                    
            img.putdata(new_data)
            img.save(file)
            print(f"Saved {file}")
        except Exception as e:
             print(f"Error processing {file}: {e}")

def main():
    folder = sys.argv[1]
    pattern = os.path.join(folder, "avatar_*.png")
    files = glob.glob(pattern)
    
    try:
        import rembg
        process_rembg(files)
    except ImportError:
        print("rembg not found. Falling back to simple PIL color matching.")
        process_pil_fallback(files)

if __name__ == "__main__":
    main()
