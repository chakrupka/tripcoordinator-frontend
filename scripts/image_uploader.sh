#!/bin/bash

echo "Drag the image you want to upload into this terminal and then press enter: "

read image_path

image_path="${image_path#\'}"
image_path="${image_path%\'}"

image_url=$(curl -X POST -F "image=@$image_path" https://aws-upload-gkgt.onrender.com/api/upload)

echo -e "\n$image_url"
echo $image_url | pbcopy
echo -e "The image url has also been copied to your clipboard.\n"
