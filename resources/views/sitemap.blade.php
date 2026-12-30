@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
@foreach($pages as $page)
    <url>
        <loc>{{ $page['loc'] }}</loc>
@if(!empty($page['lastmod']))
        <lastmod>{{ $page['lastmod'] }}</lastmod>
@endif
@if(!empty($page['image']))
        <image:image><image:loc>{{ $page['image'] }}</image:loc></image:image>
@endif
    </url>
@endforeach
</urlset>
