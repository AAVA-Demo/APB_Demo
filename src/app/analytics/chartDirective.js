(function(){
'use strict';
angular.module('creditCardApp').directive('chartDirective',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
scope.renderChart(newData);
}
});
scope.renderChart=function(data){
const canvas=element.find('canvas')[0];
if(!canvas)return;
const ctx=canvas.getContext('2d');
let chartConfig={};
if(scope.chartType==='pie'||scope.chartType==='doughnut'){
const labels=data.map(function(d){return d.category||d.cardId||d.month;});
const values=data.map(function(d){return d.totalAmount;});
const colors=scope.generateColors(data.length);
chartConfig={type:scope.chartType,data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle},animation:{duration:800,easing:'easeInOutQuart'}}};
}else if(scope.chartType==='line'||scope.chartType==='bar'){
const labels=data.map(function(d){return d.month||d.category||d.cardId;});
const values=data.map(function(d){return d.totalAmount;});
chartConfig={type:scope.chartType,data:{labels:labels,datasets:[{label:'Amount ($)',data:values,borderColor:'rgba(75,192,192,1)',backgroundColor:'rgba(75,192,192,0.2)',borderWidth:2,fill:scope.chartType==='line'}]},options:{responsive:true,maintainAspectRatio:false,title:{display:true,text:scope.chartTitle},scales:{yAxes:[{ticks:{beginAtZero:true}}]},animation:{duration:800,easing:'easeInOutQuart'}}};
}
if(scope.chart){
scope.chart.destroy();
}
scope.chart=new Chart(ctx,chartConfig);
};
scope.generateColors=function(count){
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
return colors.slice(0,count);
};
scope.$on('$destroy',function(){
if(scope.chart){
scope.chart.destroy();
}
});
}
};
}]).filter('sumBy',[function(){
return function(items,prop){
if(!items||!items.length)return 0;
return items.reduce(function(sum,item){return sum+(item[prop]||0);},0);
};
}]);
})();