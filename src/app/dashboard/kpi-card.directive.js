(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',['DashboardService',function(DashboardService){
return{
restrict:'E',
scope:{title:'@',value:'@',icon:'@',trend:'@'},
template:'<div class="kpi-card">'+
'<div class="kpi-icon"><i class="fa {{icon}} fa-3x"></i></div>'+
'<div class="kpi-content">'+
'<h4>{{::title}}</h4>'+
'<h2>₹{{value | number:0}}</h2>'+
'<span class="kpi-trend" ng-class="{\"trend-up\":trend===\"up\",\"trend-down\":trend===\"down\",\"trend-neutral\":trend===\"neutral\"}">'+
'<i class="fa" ng-class="{\"fa-arrow-up\":trend===\"up\",\"fa-arrow-down\":trend===\"down\",\"fa-minus\":trend===\"neutral\"}"></i>'+
'</span>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){}
};
}]);
})();