(function(){
'use strict';
angular.module('creditCardApp')
.directive('kpiCard',[function(){
return{
restrict:'E',
scope:{title:'=',value:'=',format:'='},
template:'<div class="panel panel-default kpi-card">'+
'<div class="panel-body">'+
'<h4>{{title}}</h4>'+
'<h2 ng-if="format===\'currency\'" class="kpi-value">{{value|currency}}</h2>'+
'<h2 ng-if="format!==\'currency\'" class="kpi-value">{{value}}</h2>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
element.addClass('kpi-card-wrapper');
}
};
}]);
})();