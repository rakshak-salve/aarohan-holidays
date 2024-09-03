from datetime import timezone
from django.db import models
from django.forms import ValidationError
from django_resized import ResizedImageField
from autoslug import AutoSlugField
from django.core.validators import MinValueValidator, MaxValueValidator
# Create your models here.

def validate_phone_length(value):
    if len(str(value)) != 10:
        raise ValidationError('Phone number must be 10 digits.')

class category(models.Model):
    category = models.CharField(max_length=150)
    visits = models.PositiveIntegerField(editable=True, auto_created=True, default=0)
    sortNote = models.CharField(max_length=300)
    date_added = models.DateTimeField(
        auto_now=True, editable=False, auto_created=True)
    def __str__(self) -> str:
        return f"{self.category}-visits:{self.visits}"


class search(models.Model):
    search = models.CharField(max_length=50)
    visits = models.IntegerField()
    def __str__(self) -> str:
        return f"{self.search}-{self.visits}"

class thubnails(models.Model):
    photo = ResizedImageField(size=[800, 450], quality=100, keep_meta=False,
                                 upload_to='aarohan_holidays/pakage/Images/pakage/Tumbnail', verbose_name="thubnail")
    order = models.IntegerField(default=0)
    def __str__(self) -> str:
        return f"{self.photo}-{self.order}"

class location(models.Model):
    country = models.ForeignKey('cities_light.Country', on_delete=models.SET_NULL, null=True, blank=True) 
    city = models.ForeignKey('cities_light.City', on_delete=models.SET_NULL, null=True, blank=True)
    description = models.TextField(blank=False)
    visits = models.PositiveIntegerField(editable=True,default=0)
    featured = models.BooleanField(default=False)
    ranking = models.PositiveIntegerField(default=0,editable=True)
    thubnail = ResizedImageField(size=[800, 300], quality=100, keep_meta=False,
                                 upload_to='aarohan_holidays/pakage/Images/location/', verbose_name="thubnail")
    
    def __str__(self) -> str:
        return f"{self.city} - {self.country} || {self.visits} | {self.featured}"
    
class pakage_duration(models.Model):
    day = models.PositiveIntegerField(default=0)
    night = models.PositiveIntegerField(null=True, default=0)
    def __str__(self):
        return f"{self.day} day - {self.night} night"
    
    
class price(models.Model):
    orignal_price = models.PositiveIntegerField(verbose_name="orignal price", null=False,blank=False)
    discount = models.BooleanField(default=False,verbose_name="discount on pakage price")
    discounted_price = models.PositiveIntegerField(verbose_name="discounted_price", null=True, blank=True)
    def __str__(self):
        return f"price - {self.orignal_price}, discount - {self.discount}, discount_price - {self.discounted_price}"
    
    

# packages
class package(models.Model):
    tumbnail = models.ManyToManyField(thubnails,verbose_name="Tumbnails")
    heading = models.CharField(max_length=50, verbose_name="heading text")
    slug = AutoSlugField(populate_from='heading')
    main_location = models.ForeignKey(location, on_delete=models.PROTECT,verbose_name="Destination location",blank=False, related_name='mainLocation')
    other_locations = models.ManyToManyField(location,blank=True,verbose_name="other location",related_name='otherLocations')
    price = models.ForeignKey(price, verbose_name=("price of tour"), on_delete=models.PROTECT)
    packageInfo = models.TextField(blank=False, null=True, help_text="Package Infomation")
    duration = models.ForeignKey(pakage_duration,on_delete=models.PROTECT,verbose_name="Duration")
    date_added = models.DateTimeField(
        auto_now=True, editable=False, auto_created=True)
    visits = models.PositiveIntegerField(editable=True, auto_created=True, default=0)
    category = models.ForeignKey(
        category, on_delete=models.PROTECT, null=True)
    tour_type = models.CharField(max_length=100, null=False, blank=False, default="domestic",editable=False)

    def save(self, *args, **kwargs):
        # Conditional logic for setting tour_type based on country
        if self.main_location.country and self.main_location.country.name.lower() == "india":
            self.tour_type = "domestic"
        else:
            self.tour_type = "international"
        super().save(*args, **kwargs)

    def __str__(self) -> str:
        return f"{self.heading}-{self.price}-{self.visits}"


tour_type = {
    "educational":"Educational Tours (School / College Tours / Industrial Visits)",
    "private":"Pilgrimage Tours (Group / Private Tours)",
    "corporate":"Corporate Tours / Events",    
    "international":"Domestic Holiday / International Holiday Tour Packages",    
    "honeymoon":"Honeymoon",
}
duration = {
    "1":"1 days",
    "2":"2 days",
    "3":"3 days",
    "4":"4 days",
    "5":"5 days",
    "6":"6 days",
    "7":"7 days",
    "8":"8 days",
    "9":"9 days",
    "10":"10 days",
    "11":"11 days",
    "12":"12 days",
    "13":"13 days",
    "14":"14 days",
    "15":"15 days",
}
tansport_type = {
    "non_ac":"Non AC",
    "ac":"AC",
}
def validate_not_in_past(value):
    if value < timezone.now().date():
        raise ValidationError('Date cannot be in the past.')

class customized_tour(models.Model):
    name = models.CharField(max_length=50)
    email = models.EmailField(max_length=254)
    phone = models.PositiveIntegerField(validators=[MinValueValidator(0),])
    tour_type = models.CharField(choices=tour_type,blank=False,null=False,max_length=100)
    group_size = models.PositiveIntegerField()
    duration =  models.CharField(choices=duration,max_length=10)
    start_date = models.DateField(auto_now=False, auto_now_add=False,validators=[validate_not_in_past])
    destination = models.CharField(max_length=50)
    tour_explain = models.TextField(null=True)
    tansport_type = models.CharField(choices=tansport_type,
        max_length=50, default='non_ac', null=True)
    request_on_date = models.DateTimeField(auto_created=True, auto_now=True)
    
    def __str__(self):
        return f"{self.name}, {self.start_date}, {self.tansport_type}, {self.duration}"


# --------------------------------------------------------------------------------------------------------------

class Contact(models.Model):
    FullName = models.CharField(max_length=30)
    Message = models.TextField()
    Email = models.EmailField()
    phone_number = models.PositiveIntegerField(validators=[MinValueValidator(0), validate_phone_length])
    Contact_on = models.DateField(auto_created=True, auto_now=True)
    def __str__(self):
        return f"{self.FullName} | {self.Contact_on}"

class Testimonials(models.Model):
    ReviewBy = models.CharField(max_length=25, verbose_name="review given by")
    Review = models.TextField(verbose_name="what is Review")
    ReviewerImage = models.ImageField(
        upload_to='aarohan_holidays/Images/Testimonials', verbose_name="reviewer's image")
    profession = models.CharField(
        max_length=25, verbose_name="Profession Of reviewer")
    date_added = models.DateTimeField(
        auto_now=True, editable=False, auto_created=True)

    def __str__(self):
        return (f"{self.ReviewBy}")

class Gallary(models.Model):
    photo_location = models.ForeignKey(location, verbose_name='name of place', on_delete=models.PROTECT)
    photos_taken = models.ImageField(
        upload_to="aarohan_holidays/Gallary/Images", max_length=None)
    author = models.CharField(
        max_length=50, verbose_name="name or insta username of person who had taken this pic", default='kiran J', null=True)
    uploaded_on = models.DateTimeField(
        auto_now=True, auto_created=True, editable=False)
    viwes = models.PositiveIntegerField(default=0, editable=True)

    def __str__(self):
        return (f"{self.photo_location.city} | {self.author}")
    

class SiteData(models.Model):
    WPNumber = models.PositiveIntegerField(validators=[MinValueValidator(0), validate_phone_length])
    SecondNumber = models.PositiveIntegerField(validators=[MinValueValidator(0), validate_phone_length])
    Instagram_Profile_Link = models.URLField(max_length=200)
    WP_Link = models.URLField(max_length=200)
    Email_id = models.EmailField(max_length=254)
    logo = models.ImageField(upload_to='aarohan_holidays/siteData/logo', null=True)
    bio_link = models.URLField(max_length=200, null=True)

    def __str__(self):
        return self.Email_id
    
# Treks and events ------------------------------------------------------------------------------------------------------------------------

class TrekEvent(models.Model):
    heading = models.CharField(max_length=50, verbose_name="heading text")
    destination_location = models.ForeignKey(location, on_delete=models.CASCADE,verbose_name="Destination location",blank=False,related_name="destination")
    fromLocation = models.ManyToManyField(location, verbose_name="what are pickup location for this tour",blank=False)
    price = models.ForeignKey(price, verbose_name=("price of tour"), on_delete=models.CASCADE)
    packageInfo = models.TextField(blank=False, null=True, help_text="Package Infomation")
    duration = models.ForeignKey(pakage_duration,on_delete=models.CASCADE,verbose_name="Duration")
    trek_on_date = models.DateField(verbose_name="Treak on Date", null=False , blank=False)
    slug = AutoSlugField(populate_from='heading',unique_with='trek_on_date',always_update=True)
    date_added = models.DateTimeField(
        auto_now=True, editable=False, auto_created=True)
    expired = models.BooleanField(default=False)
    def __str__(self) -> str:
        return f"Heading- {self.heading} | Destination- {self.destination_location.city} | Price- {self.price.discounted_price}"

from django.db.models.signals import post_save
from django.dispatch import receiver
from django.utils import timezone

@receiver(post_save, sender=TrekEvent)
def set_expired(sender, instance, **kwargs):
    if instance.trek_on_date < timezone.now().date():
        instance.expired = True
        instance.save(update_fields=['expired'])
    
class NewsLetter(models.Model):
    email = models.EmailField(max_length=254)
    date_added = models.DateTimeField(
        auto_now=True, editable=False, auto_created=True)
    def __str__(self):
        return f"{self.email}"