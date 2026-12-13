(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartOptions:'='},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart)chart.destroy();
try{
var config={
type:scope.chartType||'pie',
data:newData,
options:scope.chartOptions||{responsive:true}
};
chart=new Chart(ctx,config);
}catch(e){
console.error('Chart rendering failed',e);
element.html('<p>Unable to load chart</p>');
}
});
}
};
});
})();