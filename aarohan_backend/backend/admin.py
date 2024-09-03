# admin.py
from django import forms
from django.utils.html import format_html
from django.contrib import admin
from .models import package, thubnails, category, location, customized_tour, Contact, Testimonials, Gallary, SiteData, price, pakage_duration, TrekEvent, search, NewsLetter
admin.site.register(price)
admin.site.register(pakage_duration)
admin.site.register(NewsLetter)
class ThumbnailsInline(admin.TabularInline):
    model = package.tumbnail.through  
    extra = 1
    readonly_fields = ('thumbnail_tag', 'delete_button')

    def thumbnail_tag(self, obj):
        return format_html(f'<img src="{obj.thubnails.photo.url}" width="100" height="100" />')
    thumbnail_tag.short_description = 'Thumbnail'

    def delete_button(self, obj):
        return format_html(f'<a class="button" href="/admin/backend/thubnails/{obj.thubnails.id}/delete/">Delete</a>')
    delete_button.short_description = 'Delete'


class PackageAdmin(admin.ModelAdmin):
    inlines = [ThumbnailsInline]
    exclude = ('tumbnail',)

admin.site.register(package, PackageAdmin)

class ThumbnailsAdminForm(forms.ModelForm):
    class Meta:
        model = thubnails
        fields = '__all__'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        if self.instance and self.instance.pk:
            self.fields['photo'].widget.attrs['readonly'] = True

    def clean_image(self):
        instance = getattr(self, 'instance', None)
        if instance and instance.pk:
            return instance.photo
        else:
            return self.cleaned_data['photo']

class ThumbnailsAdmin(admin.ModelAdmin):
    form = ThumbnailsAdminForm
    readonly_fields = ('image_tag',)

    def image_tag(self, obj):
        return format_html(f'<a href="{obj.photo.url}" target="_blank"><img src="{obj.photo.url}" width="150" height="150" /></a>')
    image_tag.short_description = 'Image Preview'

admin.site.register(thubnails, ThumbnailsAdmin)
admin.site.register(category)
admin.site.register(search)

class LocationAdminForm(forms.ModelForm):
    class Meta:
        model = location
        fields = '__all__'

    class Media:
        js = ('admin/js/locations.js',)

class LocationAdmin(admin.ModelAdmin):
    form = LocationAdminForm

admin.site.register(location, LocationAdmin)
admin.site.register(SiteData)

from import_export.admin import ImportExportModelAdmin

class CustomizedTourAdmin(ImportExportModelAdmin, admin.ModelAdmin):
    pass

admin.site.register(customized_tour, CustomizedTourAdmin)

class ContactAdmin(ImportExportModelAdmin, admin.ModelAdmin):
    pass

admin.site.register(Contact, ContactAdmin)
admin.site.register(Testimonials)
admin.site.register(Gallary)



