(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartId:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
let chartInstance=null;
function renderChart(){
if(!scope.chartData||!scope.chartData.length)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
let labels=[];
let data=[];
let backgroundColor=[];
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(scope.chartType==='bar'||scope.chartType==='pie'){
labels=scope.chartData.map(function(item){
return item.category||item.cardNumber||item.cardId;
});
data=scope.chartData.map(function(item){
return item.totalAmount||item.totalSpend;
});
backgroundColor=colors.slice(0,data.length);
}else if(scope.chartType==='line'){
labels=scope.chartData.map(function(item){
return item.month;
});
data=scope.chartData.map(function(item){
return item.totalSpend;
});
backgroundColor='rgba(54,162,235,0.2)';
}
const config={type:scope.chartType,data:{labels:labels,datasets:[{label:'Amount (₹)',data:data,backgroundColor:scope.chartType==='line'?backgroundColor:backgroundColor,borderColor:scope.chartType==='line'?'rgba(54,162,235,1)':backgroundColor,borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,scales:scope.chartType!=='pie'?{yAxes:[{ticks:{beginAtZero:true}}]}:{}}};
chartInstance=new Chart(ctx,config);
}
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
}
};
}]);
})();