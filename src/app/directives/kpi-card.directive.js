(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'=',value:'=',format:'='},template:'<div class="kpi-card"><h3>{{label}}</h3><div class="value">{{formattedValue}}</div></div>',link:function(scope){scope.$watch('value',function(){if(scope.format==='currency'){scope.formattedValue='$'+(scope.value||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');}else{scope.formattedValue=scope.value||0;}});}};
}]);
})();