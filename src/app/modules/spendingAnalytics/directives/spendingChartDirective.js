(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',[function(){
return{restrict:'E',scope:{data:'=',labels:'=',type:'@'},template:'<canvas class="chart" chart-data="data" chart-labels="labels" chart-type="type" chart-options="options"></canvas>',link:function(scope,element,attrs){
scope.options={responsive:true,maintainAspectRatio:false};
}};
}]);
})();