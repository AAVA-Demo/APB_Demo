(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('trendChart',function(){
return{
restrict:'E',
scope:{chartData:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart)chart.destroy();
try{
var config={
type:'line',
data:newData,
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
};
chart=new Chart(ctx,config);
}catch(e){
console.error('Chart rendering failed',e);
element.html('<p>Unable to load visualization</p>');
}
});
}
};
});
})();