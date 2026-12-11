(function(){
'use strict';
angular.module('app.analytics').directive('trendChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.month+' '+item.year;});
var amounts=newData.map(function(item){return item.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#3498db',
backgroundColor:'rgba(52,152,219,0.1)',
fill:true,
tension:0.4
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
scales:{
yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '$'+value;}}}]
},
legend:{display:false},
title:{display:true,text:'Monthly Spend Trends'}
}
});
}
},true);
}
};
});
})();