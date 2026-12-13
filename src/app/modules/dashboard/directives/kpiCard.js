(function(){'use strict';angular.module('app.dashboard').directive('kpiCard',['$filter',function($filter){return{restrict:'E',scope:{label:'@',value:'<',icon:'@',colorClass:'@'},template:'<div class="kpi-card panel panel-default">'+
'<div class="panel-body">'+
'<div class="kpi-icon {{colorClass}}"><i class="glyphicon {{icon}}"></i></div>'+
'<div class="kpi-content">'+
'<h4>{{label}}</h4>'+
'<h2>{{formattedValue}}</h2>'+
'</div>'+
'</div>'+
'</div>',link:function(scope){scope.$watch('value',function(newVal){if(newVal!==undefined&&newVal!==null){scope.formattedValue=$filter('currencyFormat')(newVal);}});}};}]);})();