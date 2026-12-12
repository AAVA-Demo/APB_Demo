(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChartDirective',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',onClick:'='},
template:'<canvas id="{{chartId}}" width="400" height="250"></canvas>',
link:function(scope,element,attrs){
scope.chartId='spending_chart_'+Math.random().toString(36).substr(2,9);
$timeout(function(){
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
let labels=[];
let data=[];
if(scope.chartType==='line'){
labels=scope.chartData.map(function(item){return item.month;});
data=scope.chartData.map(function(item){return item.totalSpend;});
}else if(scope.chartType==='pie'){
labels=scope.chartData.map(function(item){return item.category;});
data=scope.chartData.map(function(item){return item.amount;});
}
const chartConfig={type:scope.chartType,data:{labels:labels,datasets:[{label:'Spending',data:data,backgroundColor:scope.chartType==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#E7E9ED','#8E5EA2','#3cba9f']:'rgba(75,192,192,0.2)',borderColor:scope.chartType==='pie'?'#fff':'rgba(75,192,192,1)',borderWidth:2}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(scope.onClick&&item.length>0&&scope.chartType==='pie'){
const index=item[0]._index;
const category=labels[index];
scope.$apply(function(){
scope.onClick(category);
});
}
}}};
new Chart(ctx,chartConfig);
},100);
}
};
}]);
})();