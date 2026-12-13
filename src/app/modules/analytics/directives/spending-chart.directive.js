(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chart=null;
scope.$watch('data',function(newData){
if(newData){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
if(scope.type==='category'){
const labels=newData.map(function(d){return d.category;});
const values=newData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.type==='trend'){
const labels=newData.map(function(d){return d.month;});
const values=newData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();