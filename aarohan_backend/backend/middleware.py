# your_app/middleware.py
from django.utils.deprecation import MiddlewareMixin
from django.template.response import TemplateResponse

class AdminScriptInjectionMiddleware(MiddlewareMixin):
    def process_template_response(self, request, response):
        if request.path.startswith('/admin/') and response.status_code == 200:
            def inject_script(response):
                script_tag = '<script src="/static/js/tinyInject.js"></script>'
                if isinstance(response.content, bytes):
                    response.content = response.content.replace(
                        b'</body>', 
                        script_tag.encode() + b'</body>'
                    )
                else:
                    response.content = response.content.replace(
                        '</body>', 
                        script_tag + '</body>'
                    )
                return response
            
            if isinstance(response, TemplateResponse):
                response.add_post_render_callback(inject_script)
                
        return response
