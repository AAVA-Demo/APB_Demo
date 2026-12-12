(function(){'use strict';angular.module('dashboardModule').directive('kpiCard',function(){return{restrict:'E',scope:{kpi:'=',label:'@',icon:'@',color:'@'},template:'<div class="panel panel-default kpi-card" ng-class="color">'+
'<div class="panel-body">'+
'<div class="row">'+
'<div class="col-xs-3"><i class="fa {{icon}} fa-3x"></i></div>'+
'<div class="col-xs-9 text-right">'+
'<div class="kpi-value">{{kpi | currency:"$":0}}</div>'+
'<div class="kpi-label">{{label}}</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.$watch('kpi',function(newVal,oldVal){if(newVal!==oldVal){element.find('.kpi-value').addClass('kpi-updated');setTimeout(function(){element.find('.kpi-value').removeClass('kpi-updated');},500);}});}}};});})();