// static/admin/js/my_custom_admin.js
document.addEventListener('DOMContentLoaded', function() {
  var countrySelect = document.getElementById('id_country');
  var citySelect = document.getElementById('id_city');
  citySelect.innerHTML = '';
  function updateCityOptions(cities) {
      citySelect.innerHTML = '';
      cities.forEach(function(city) {
          var option = document.createElement('option');
          option.value = city.id;
          option.textContent = city.name;
          citySelect.appendChild(option);
      });
  }

  countrySelect.addEventListener('change', function() {
      var countryId = this.value;
      if (countryId) {
          fetch(`/adminApi/load-cities/?country_id=${countryId}`)
              .then(response => response.json())
              .then(data => {
                  updateCityOptions(data);
              })
              .catch(error => {
                  console.error('Error loading cities:', error);
                  updateCityOptions([]);
              });
      } else {
          updateCityOptions([]);
      }
  });
});
