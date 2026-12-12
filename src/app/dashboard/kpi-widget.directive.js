(function(){'use strict';angular.module('ccDashboardModule').directive('kpiWidget',[function(){return{restrict:'E',scope:{icon:'@',label:'@',value:'@'},template:'<div class="kpi-card">'+
'<div class="kpi-icon">{{icon}}</div>'+
'<div class="kpi-label">{{label}}</div>'+
'<div class="kpi-value">{{value}}</div>'+
'</div>'};}]);})();