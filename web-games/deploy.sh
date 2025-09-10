#!/bin/bash

# Get the current directory (where the script is located)
PROJECT_PATH=$(pwd)
DIST_PATH="$PROJECT_PATH/dist"

# Check if we are in the root folder of the project (where package.json is located)
if [ ! -f "$PROJECT_PATH/package.json" ]; then
  echo "Error: This script should be run from the root of the project (where package.json is located)."
  exit 1
fi

# Pull the latest updates from the Git repository
echo "Pulling the latest updates from the Git repository..."
git pull origin main

# Check if the Git pull was successful
if [ $? -ne 0 ]; then
  echo "Failed to pull updates from Git. Exiting the script."
  exit 1
fi

# Run the build command for Vue.js
echo "Running the build process for the application..."
npm run build

# Check if the build was successful
if [ $? -ne 0 ]; then
  echo "Build failed. Exiting the script."
  exit 1
fi

# Check if the .htaccess file exists in the dist directory
HTACCESS_PATH="$DIST_PATH/.htaccess"
if [ ! -f $HTACCESS_PATH ]; then
  echo ".htaccess file not found, creating a new one..."

  # Create the .htaccess file with the necessary rules for Vue routing
  cat <<EOL > $HTACCESS_PATH
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</IfModule>
EOL

  echo ".htaccess file created successfully."
else
  echo ".htaccess file already exists."
fi

echo "Process completed. The application is updated, built, and the .htaccess file is ready."
