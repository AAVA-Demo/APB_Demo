(function(){
'use strict';
angular.module('creditCard.dashboard').component('kpiCard',{bindings:{title:'<',value:'<',icon:'<'},template:'<div class="kpi-card"><div class="kpi-icon"><i class="glyphicon" ng-class="$ctrl.icon"></i></div><div class="kpi-content"><h4>{{$ctrl.title}}</h4><h2>{{$ctrl.value|currency}}</h2></div></div>'});
})();