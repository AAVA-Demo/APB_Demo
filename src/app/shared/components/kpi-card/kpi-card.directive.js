(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){return{restrict:'E',scope:{label:'=',value:'=',format:'='},templateUrl:'src/app/shared/components/kpi-card/kpi-card.html',link:function(scope){scope.getFormattedValue=function(){if(scope.format==='currency'){return'$'+(scope.value||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');}return scope.value||0;};}};}]);
})();