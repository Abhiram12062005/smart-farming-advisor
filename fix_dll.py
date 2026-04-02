import bitsandbytes, shutil, os

d = os.path.dirname(bitsandbytes.__file__)
print("BNB folder:", d)
print("All DLLs:")
dlls = [f for f in os.listdir(d) if ".dll" in f]
for dll in sorted(dlls):
    print(" ", dll)

# Fix wrong name: cuda1121 → cuda118
wrong = os.path.join(d, "libbitsandbytes_cuda1121.dll")
right = os.path.join(d, "libbitsandbytes_cuda118.dll")
if os.path.exists(wrong) and not os.path.exists(right):
    shutil.copy(wrong, right)
    print("\n✅ Copied cuda1121 -> cuda118")

wrong2 = os.path.join(d, "libbitsandbytes_cuda1121_nocublaslt.dll")
right2 = os.path.join(d, "libbitsandbytes_cuda118_nocublaslt.dll")
if os.path.exists(wrong2) and not os.path.exists(right2):
    shutil.copy(wrong2, right2)
    print("✅ Copied cuda1121_nocublaslt -> cuda118_nocublaslt")

print("\nDone! DLLs now:")
for f in sorted(os.listdir(d)):
    if "cuda118" in f:
        print(" ", f)