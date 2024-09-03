from backend import models as backendModel
from rest_framework import serializers
from cities_light import models as citiesLightModel

        
class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.category
        fields = '__all__'
        
class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.Testimonials
        fields = '__all__'
        
class siteDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.SiteData
        fields = '__all__'


class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = citiesLightModel.Country
        fields = ['name','code2','slug','phone']

        
class RegionSerializer(serializers.ModelSerializer):
    class Meta:
        model = citiesLightModel.Region
        fields = '__all__'
        
class SubRegionSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = citiesLightModel.SubRegion
        fields = ['name','display_name','slug','region','country']
        
class CitySerializer(serializers.ModelSerializer):
    subregion = SubRegionSerializer()
    region = RegionSerializer()
    country = CountrySerializer()
    class Meta:
        model = citiesLightModel.City
        fields = ['name','slug','search_names','display_name','country','region','subregion']
        
class locationSerializer(serializers.ModelSerializer):
    country = CountrySerializer()
    city = CitySerializer()
    class Meta:
        model = backendModel.location
        fields = '__all__'

        
class priceSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.price
        fields = ['orignal_price', 'discount', 'discounted_price']
        
class pakage_durationSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.pakage_duration
        fields = ['day','night']
        
class tumbnailSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.thubnails
        fields = ['photo','order']
        
class SearchSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.search
        fields = '__all__'

        
class PackageSerializer(serializers.ModelSerializer):
    price = priceSerializer()
    duration = pakage_durationSerializer()
    main_location = locationSerializer()
    other_locations = locationSerializer(many=True)
    tumbnail = tumbnailSerializer(many=True)
    category = CategorySerializer()
    class Meta:
        model = backendModel.package
        fields = '__all__'
        
class PakageNameSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.package
        fields = ['heading','slug']
        
class GallarySerializer(serializers.ModelSerializer):
    photo_location = locationSerializer()
    
    class Meta:
        model = backendModel.Gallary
        fields = '__all__'
        
        
class TrekEventSerializer(serializers.ModelSerializer):
    # ForeignKey fields
    destination_location = locationSerializer()
    price = priceSerializer()
    duration = pakage_durationSerializer()
    # many to many fields
    fromLocation = locationSerializer(many=True)
    class Meta:
        model = backendModel.TrekEvent
        fields = '__all__'
        


class contactSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.Contact
        fields = ['FullName', 'Message', 'Email', 'phone_number']
        
class customizedTourSerializer(serializers.ModelSerializer):
    class Meta:
        model = backendModel.customized_tour
        fields = '__all__'
        
        
      
class OfferedCountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = citiesLightModel.Country  # Use the appropriate Country model reference
        fields = ['name']  # Assuming 'name' is the field in the Country model
