(function(){'use strict';angular.module('creditCardApp').directive('kpiCard',function(){return{restrict:'E',scope:{title:'=',value:'=',format:'=',icon:'='},template:'<div class="panel panel-default kpi-card">'+
'<div class="panel-body">'+
'<div class="kpi-icon"><span class="glyphicon {{icon}}"></span></div>'+
'<h4>{{title}}</h4>'+
'<p class="kpi-value" ng-if="format===\'currency\'">₹{{value | number:2}}</p>'+
'<p class="kpi-value" ng-if="format!==\'currency\'">{{value}}</p>'+
'</div>'+
'</div>',link:function(scope,element,attrs){}};});})();