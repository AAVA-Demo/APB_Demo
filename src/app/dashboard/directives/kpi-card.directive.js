(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'@',value:'<',currency:'@',icon:'@',change:'<'},
template:'<div class="kpi-card">'+
'<div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div>'+
'<div class="kpi-content">'+
'<h4>{{title}}</h4>'+
'<h2>{{currency}}{{value|number:2}}</h2>'+
'<span ng-if="change" class="kpi-change" ng-class="{positive:change>0,negative:change<0}">'+
'{{change>0?"+":""}}{{change|number:1}}%'+
'</span>'+
'</div>'+
'</div>'
};
}]);
})();