(function(){'use strict';angular.module('dashboardModule').directive('kpiCard',function(){return{restrict:'E',scope:{kpiTitle:'@',kpiValue:'=',kpiIcon:'@'},template:'<div class="panel panel-default">'+
'<div class="panel-body">'+
'<div class="row">'+
'<div class="col-xs-3">'+
'<span class="glyphicon {{kpiIcon}} kpi-icon"></span>'+
'</div>'+
'<div class="col-xs-9 text-right">'+
'<div class="kpi-value">${{kpiValue|number:2}}</div>'+
'<div class="kpi-title">{{kpiTitle}}</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'};});})();