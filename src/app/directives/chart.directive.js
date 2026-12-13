(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',function(){
return{
restrict:'A',
scope:{chartData:'=',chartType:'@'},
link:function(scope,element,attrs){
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
if(chart){
chart.destroy();
}
var ctx=element[0].getContext('2d');
var chartConfig={
type:newData.type||scope.chartType||'bar',
data:{
labels:newData.labels,
datasets:[{
label:'Amount (₹)',
data:newData.data,
backgroundColor:newData.colors||'#36A2EB',
borderColor:newData.colors||'#36A2EB',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
scales:{
yAxes:[{ticks:{beginAtZero:true}}]
}
}
};
chart=new Chart(ctx,chartConfig);
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();