#!/bin/bash
Env=$1
NODE_VERSION=$2
PROJECT_NAME=$3

. ~/.nvm/nvm.sh
. ~/.profile
. ~/.bashrc

nvm install $NODE_VERSION
npm install -g pm2
pm2 list

job="${PROJECT_NAME}-FE"
dirName=$job-dist
tmpDir="tmp-${PROJECT_NAME}-fe"

cd /mnt/

rm -rf $tmpDir

mkdir $tmpDir
tar -ozxf $PROJECT_NAME.tar.gz -C $tmpDir

pm2 stop $job
pm2 delete $job

rm -rf $dirName 2>/dev/null
mv $tmpDir $dirName

pm2 start /mnt/pm2.json