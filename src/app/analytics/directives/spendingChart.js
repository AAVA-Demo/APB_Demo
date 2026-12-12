(function(){
'use strict';
angular.module('transactionAnalytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{config:'='},
template:'<div class="chart-container"><canvas></canvas></div>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('config',function(config){
if(config){
const canvas=element.find('canvas')[0];
if(chart){
chart.destroy();
}
chart=new Chart(canvas,config);
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();