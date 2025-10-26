
echo "Building app..."
npm run build

echo "Deploying files to server..."
scp -r dist/* root@69.62.105.179:/var/www/project2/frontend/dist/