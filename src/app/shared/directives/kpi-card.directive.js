(function(){
'use strict';
angular.module('creditCardApp.shared')
.directive('kpiCard',['$filter',function($filter){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',trend:'@'},
template:'<div class="kpi-card"><div class="kpi-label" aria-label="{{label}}"><i class="glyphicon {{icon}}"></i> {{label}}</div><div class="kpi-value" aria-label="{{label}}: {{formattedValue}}">{{formattedValue}}</div></div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(angular.isNumber(newVal)){
scope.formattedValue=$filter('currency')(newVal,'$',2);
}else{
scope.formattedValue='N/A';
}
});
}
};
}]);
})();