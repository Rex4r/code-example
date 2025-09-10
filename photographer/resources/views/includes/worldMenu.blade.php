<div class="world-menu @if($alwaysVisibleOnDesktop ?? false) world-menu_always-visible-on-desktop @endif world-menu__no-transition" >
  <div class="world-menu__wrapper">
    @foreach($countryGroups as $group)
      <div class="world-menu__country-group">
        <div class="world-menu__country-list">
          @foreach($group as $country)
            <a href="/world/{{ $country->slug }}" class="world-menu__country-item link js-router-link">{{ $country->name }}</a>
          @endforeach
        </div>
        <div class="world-menu__country-letter link link_no-hover">
          {{ mb_strtoupper(mb_substr($group[0]->name, 0, 1)) }}
        </div>
      </div>
    @endforeach
  </div>
</div>
