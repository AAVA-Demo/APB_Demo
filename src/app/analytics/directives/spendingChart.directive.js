(function(){
'use strict';
angular.module('analytics').directive('spendingChart',[function(){
return{restrict:'E',scope:{data:'=',type:'@',title:'@'},template:'<div class="chart-container"><h4>{{title}}</h4><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('data',function(newData){
if(newData){
scope.renderChart(newData);
}
});
scope.renderChart=function(data){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(scope.chartInstance){
scope.chartInstance.destroy();
}
if(scope.type==='line'){
const labels=data.map(function(d){return d.month;});
const values=data.map(function(d){return d.totalSpend;});
scope.chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.type==='pie'){
const labels=Object.keys(data);
const values=labels.map(function(key){return data[key].totalAmount;});
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
scope.chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false}});
}
};
}};
}]);
})();