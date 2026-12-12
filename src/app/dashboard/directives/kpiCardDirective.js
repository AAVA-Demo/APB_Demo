(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',['$filter','$animate',function($filter,$animate){
return{
restrict:'E',
scope:{kpi:'='},
templateUrl:'src/app/dashboard/views/kpi-card.html',
link:function(scope,element,attrs){
scope.formatValue=function(value,unit){
if(unit==='USD'){
return $filter('currency')(value,'$',0);
}
return value;
};
}
};
}]);
})();