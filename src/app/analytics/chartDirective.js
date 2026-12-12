(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartLabel:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
let chart=null;
scope.$watch('chartData',function(newData){
if(!newData||newData.length===0)return;
const canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chart)chart.destroy();
const config=buildChartConfig(newData,scope.chartType,scope.chartLabel);
chart=new Chart(ctx,config);
},true);
function buildChartConfig(data,type,label){
if(type==='line'){
return{
type:'line',
data:{
labels:data.map(function(d){return d.month;}),
datasets:[{label:label,data:data.map(function(d){return d.totalSpend;}),borderColor:'#007bff',fill:false}]
},
options:{responsive:true,maintainAspectRatio:false}
};
}else if(type==='bar'){
return{
type:'bar',
data:{
labels:data.map(function(d){return d.cardName||d.cardId;}),
datasets:[{label:label,data:data.map(function(d){return d.totalSpend;}),backgroundColor:'#28a745'}]
},
options:{responsive:true,maintainAspectRatio:false}
};
}else if(type==='pie'){
return{
type:'pie',
data:{
labels:data.map(function(d){return d.category;}),
datasets:[{data:data.map(function(d){return d.amount;}),backgroundColor:['#ff6384','#36a2eb','#ffce56','#4bc0c0','#9966ff','#ff9f40','#c9cbcf','#8bc34a','#e91e63']}]
},
options:{responsive:true,maintainAspectRatio:false}
};
}
}
}
};
}]);
})();