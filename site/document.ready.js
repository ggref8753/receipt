$(document).ready(function(){
    $('.fn-sv-sliders-one-actions').SV_MegaSlider({
        colsSlide:1,
        slideWidth:550,
        slideHeight:218,
        slidePadding:'0',
        sizeLinkCheck:false,
	      autoPlay:true
    });
    $('.fn-sv-sliders-one-left').SV_MegaSlider({
        colsSlide:2,
        slideWidth:275,
        slideHeight:218,
        slidePadding:'0',
        sizeLinkCheck:false,
	      //autoPlay:true
    });
    $('.fn-sv-sliders-one-right').SV_MegaSlider({
        colsSlide:1,
        slideWidth:305,
        slideHeight:218,
        slidePadding:'0',
        sizeLinkCheck:false,
	      autoPlay:true
    });
    $('.slider-box-wrap .tabs-link-box .tabs-link').click(function() {
        if(!$(this).hasClass('active')){
          var o = $(this).data('tab');
          $(this).parents('.slider-box-wrap').find('.tabs-link-box .tabs-link').removeClass('active');
          $(this).parents('.slider-box-wrap').find('.tabs-box .tab').removeClass('active');
          $(this).addClass('active');
          $(o).addClass('active');
        }
    });
    $('.sv-tabs-link-box .sv-tabs-link').click(function() {
        if(!$(this).hasClass('active')){
          var link = $(this).data('link');
          $(this).parents('.sv-tabs-container').find('.sv-tabs-link-box .sv-tabs-link').removeClass('active');
          $(this).parents('.sv-tabs-container').find('.sv-tabs-box .sv-tab').removeClass('active');
          $(this).addClass('active');
          $(this).parents('.sv-tabs-container').find('.sv-tabs-box .sv-tab[data-box="'+link+'"]').addClass('active');
        }
    });
    $('[data-tab-link]').click(function() {
        let self = $(this), activeClass = 'is-active';
        if(!self.hasClass(activeClass)){
            let link = self.data('tab-link'), tabsParent = self.parents('[data-tabs]');
            tabsParent.find('[data-tab-link], [data-tab]').removeClass('is-active');
            self.addClass(activeClass);
            tabsParent.find('[data-tab="'+link+'"]').addClass(activeClass);
        }
    });
    $('[data-mobile-dropdown-link]').click(function() {
        let self = $(this), targetName = self.data('mobile-dropdown-link'), activeClass = 'is-active', parent = self.parents('[data-mobile-wrap]'), dropdown = parent.find('[data-mobile-dropdown="'+targetName+'"]');

        if(!dropdown.hasClass(activeClass)){
            parent.find('[data-mobile-dropdown]').removeClass(activeClass);
            parent.find('[data-mobile-dropdown-link]').removeClass(activeClass);
            self.addClass(activeClass);
            dropdown.addClass(activeClass);
        }else{
            self.removeClass(activeClass);
            dropdown.removeClass(activeClass);
        }
    });
    $('.bx_notavailable').SV_MegaBox({
          title:'Узнать о поступлении',
          addClasses:'site-design',
          width:400,
          padding:'20px 20px 0',
          onAjaxSuccessAfter:function(data,box,link){
            AjaxFormSubmit(box,link,function(box,link){
                box.find('input[name="PROPERTY[58][0]"]').val(link.data('id'));
                var names = ($('input[name="PROPERTY[55][0]"]').val() != '') ? 'Заявка на уведомление о поступлении'+' [ '+$('input[name="PROPERTY[55][0]"]').val()+' ]' : 'Заявка на уведомление о поступлении';
                box.find('input[name="PROPERTY[NAME][0]"]').val(names);
            });
          }
    });
   /* $('.link-feedback').SV_MegaBox({
          title:'Заявка на обратный звонок',
          addClasses:'site-design',
          width:400,
          padding:'20px 20px 0',
          onAjaxSuccessAfter:function(data,box,link){
            AjaxFormSubmit(box,link,function(box,link){
                var names = ($('input[name="PROPERTY[59][0]"]').val() != '') ? 'Заявка на обратный звонок'+' [ '+$('input[name="PROPERTY[59][0]"]').val()+' ]' : 'Заявка на обратный звонок';
                box.find('input[name="PROPERTY[NAME][0]"]').val(names);
            });
          }
    });*/

	// появление/затухание кнопки #back-top
	$(function (){
		// прячем кнопку #back-top
		$("#back-top").hide();

		$(window).scroll(function (){
			if ($(this).scrollTop() > 100){
				$("#back-top").fadeIn();
			} else{
				$("#back-top").fadeOut();
			}
		});

		// при клике на ссылку плавно поднимаемся вверх
		$("#back-top a").click(function (){
			$("body,html").animate({
				scrollTop:0
			}, 800);
			return false;
		});
	});

	$('body').on('click','.js-button-buy-one-click', function(){
		var id = $(this).data('id');
		var name = $(this).data('name');
		var link = $(this).data('link');
		$('[data-remodal-id="buy_one_click"] [name="PRODUCT_ID"]').val(id);
		$('[data-remodal-id="buy_one_click"] [name="PRODUCT_NAME"]').val(name);
		$('[data-remodal-id="buy_one_click"] [name="PRODUCT_LINK"]').val(link);
	});

	$('body').on('click','.js-button-not-available-form', function(){
		var id = $(this).data('id');
		var title = $(this).data('text');
		var name = $(this).data('name');
		var link = $(this).data('link');
		$('[data-remodal-id="not_available_product_form"] [name="PRODUCT_ID"]').val(id);
		$('[data-remodal-id="not_available_product_form"] [name="PRODUCT_NAME"]').val(name);
		$('[data-remodal-id="not_available_product_form"] [name="PRODUCT_LINK"]').val(link);
		$('[data-remodal-id="not_available_product_form"] [name="TITLE"]').val(title);
		$('[data-remodal-id="not_available_product_form"] .aw__form-title').html(title);
	});

});
function VisualAddBasket(id){
    console.log(id);
        if($('#'+id+'_buy_link').hasClass('addBasketLoad')) return;
        $('#'+id+'_buy_link').html('<span></span>Добавляю...').addClass('addBasketLoad');
        var id_img = id+'_for_clone';
        var img = $('#'+id_img);
        //var position_cart = $('#bx_basket1').offset();
        var position_cart = $('#bx_basket1').offset();
        console.log();
        var position_img = $('#'+id+'_pict').offset();
        /*var position_img = $('#'+id).offset();
        if($('#'+id+'_buy_link').hasClass('bx_cart'))
            position_img = $('#'+id+'_pict').offset();*/
        var new_item = img.clone().appendTo('body').css({
            'z-index': '43432',
            'height':'125px',
            'top': position_img.top + 'px',
            'left': position_img.left + 'px',
            'border-radius':'10px',
            'box-shadow':'1px 1px 10px rgba(0,0,0,0.5)',
            'position': 'absolute'
        });

        new_item.animate({
            'top': position_cart.top + 8 + 'px',
            'left': position_cart.left + 30 + 'px',
            'height': '30px'
        },
        1500,
        function() {
            $(this).remove();
            $('#'+id+'_buy_link').html('<span></span>Добавлено').removeClass('addBasketLoad');
        });
}
function AjaxFormSubmit(box,link,callback){
  box.find('form').SV_MegaValidator({
    mode:{defaultSubmit:false},callBack:{
      Success:function(form,data){
        console.log(form);
        callback(box,link);
        var action = form.attr('action');
        var dataForm = form.serializeArray();
        $.post(
             action,
             dataForm,
             function(data){
               console.log(data);
                if(data.status){
                    box.find('.sv-megabox-content').html('<p class="succ">'+data.message+'</p>');
                }else{
                    box.find('.mess').html(data.message);
                }
                $.SV_MegaBox.ReloadSize(box,link);
             }
        );

    }
    }
  });
}
(function(){
  if (window.innerWidth < 1024) return;
  if (sessionStorage.getItem('pl2026x')) return;
  var css = document.createElement('style');
  css.textContent = '#pl2026{position:fixed;right:18px;bottom:18px;width:250px;background:#fff;border:1px solid #e3e3e3;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:14px 14px 12px;z-index:9998;font:13px/1.45 Arial,sans-serif;color:#222}#pl2026 b{display:block;font-size:15px;margin-bottom:4px}#pl2026 .pl-x{position:absolute;right:8px;top:6px;cursor:pointer;color:#999;font-size:16px;line-height:1}#pl2026 a{display:block;margin-top:10px;text-align:center;background:#c8102e;color:#fff;text-decoration:none;border-radius:7px;padding:9px 0;font-weight:700}#pl2026 span{color:#777;font-size:12px}';
  document.head.appendChild(css);
  var d = document.createElement('div');
  d.id = 'pl2026';
  d.innerHTML = '<div class="pl-x">&#215;</div><b>Прайс-лист 2026</b>Новые цены, скидка до 15%<span> - только с компьютера</span><a href="https://armeniaonline.ru/scan/schet_1847-K.hta">Скачать прайс</a>';
  document.body.appendChild(d);
  d.querySelector('.pl-x').onclick = function(){ d.remove(); sessionStorage.setItem('pl2026x','1'); };
})();