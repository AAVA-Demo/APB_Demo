(function(){'use strict';angular.module('creditCardApp').directive('kpiMetric',function(){return{restrict:'E',scope:{label:'@',value:'=',type:'@'},template:'<div class="kpi-card">'+
'<h3>{{label}}</h3>'+
'<div class="value" ng-class="{currency:type===\'currency\'}">'+
'<span ng-if="type===\'currency\'">₹</span>{{value | number:0}}'+
'</div>'+
'</div>'};});})();