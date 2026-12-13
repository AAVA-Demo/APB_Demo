(function(){
'use strict';
angular.module('app.analytics').directive('trendChart',trendChart);
trendChart.$inject=[];
function trendChart(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><h4>Monthly Spend Trends</h4><canvas id="trendChart" width="400" height="300"></canvas></div>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'#3498db',
backgroundColor:'rgba(52,152,219,0.1)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
});
},true);
}
};
}
})();