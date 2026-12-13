(function(){
'use strict';
angular.module('dashboardModule').component('kpiCard',{
bindings:{label:'<',value:'<',icon:'<',trend:'<'},
template:'<div class="kpi-card"><div class="kpi-card-icon">{{$ctrl.icon}}</div><div class="kpi-card-title">{{$ctrl.label}}</div><div class="kpi-card-value">{{$ctrl.value|currency}}</div><div ng-if="$ctrl.trend" class="kpi-card-trend"><span ng-class="{\"text-success\":$ctrl.trend===\"up\",\"text-danger\":$ctrl.trend===\"down\"}">{{$ctrl.trend}}</span></div></div>'
});
})();