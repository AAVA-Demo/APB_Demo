(function(){
'use strict';
angular.module('spendingAnalytics').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
link:function(scope,element){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
}
},true);
}
};
}]);
})();