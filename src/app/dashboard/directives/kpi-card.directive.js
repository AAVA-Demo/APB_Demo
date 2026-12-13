(function(){
'use strict';
angular.module('ccDashboardModule').directive('kpiCard',function(){
return{
restrict:'E',
scope:{metric:'='},
template:'<div class="kpi-card"><div class="row"><div class="col-xs-3"><span class="glyphicon {{metric.iconClass}} {{metric.colorClass}}" style="font-size:40px"></span></div><div class="col-xs-9 text-right"><div class="kpi-value {{metric.colorClass}}">{{metric.formattedValue}}</div><div class="kpi-label">{{metric.label}}</div></div></div></div>'
};
});
})();