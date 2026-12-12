(function(){
'use strict';
angular.module('creditCardApp')
.directive('kpiCard',['$filter',function($filter){
return{
restrict:'E',
scope:{
title:'=',
value:'=',
format:'='
},
template:'<div class="kpi-card"><h3>{{title}}</h3><div class="value">{{formattedValue}}</div></div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue=$filter('currency')(newVal,'₹');
}else{
scope.formattedValue=newVal;
}
});
}
};
}]);
})();