<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@yield('metaTitle')</title>
  @vite(['resources/css/app.css'])
  @yield('styles')
</head>
<body>
<div class="loading"></div>
<style>
.loading {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 1000;
  background: white;
}
</style>
@yield('container')

@vite(['resources/js/app.js'])
</body>
</html>
