(function(){
'use strict';
angular.module('dashboard').directive('kpiWidget',['$filter',function($filter){
return{
restrict:'E',
scope:{label:'@',value:'<',format:'@'},
template:'<div class="kpi-widget"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{displayValue}}</div></div>',
link:function(scope,element,attrs){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.displayValue=$filter('currency')(newVal,'₹');
}else if(scope.format==='number'){
scope.displayValue=$filter('number')(newVal,0);
}else{
scope.displayValue=newVal;
}
});
}
};
}]);
})();