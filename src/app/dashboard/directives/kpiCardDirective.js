(function(){'use strict';angular.module('dashboardModule').directive('kpiCard',[function(){return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="kpi-card">'+
'<div class="kpi-icon"><span class="glyphicon {{icon}}"></span></div>'+
'<h3>{{label}}</h3>'+
'<div class="kpi-value">{{value | currency:"$":0}}</div>'+
'</div>'};}]);})();