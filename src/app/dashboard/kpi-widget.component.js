(function(){
'use strict';
angular.module('creditCardApp').component('kpiWidget',{
bindings:{kpiData:'<'},
template:'<div class="panel panel-default kpi-widget">'+
'<div class="panel-body">'+
'<div class="row">'+
'<div class="col-xs-3"><span class="glyphicon {{$ctrl.kpiData.icon}} kpi-icon"></span></div>'+
'<div class="col-xs-9 text-right">'+
'<div class="kpi-value">{{$ctrl.kpiData.unit}}{{$ctrl.kpiData.value | number:2}}</div>'+
'<div class="kpi-label">{{$ctrl.kpiData.label}}</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'
});
})();