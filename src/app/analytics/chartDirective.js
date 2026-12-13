(function(){
'use strict';
angular.module('creditCardApp').directive('analyticsChart',function(){
return{
restrict:'E',
scope:{type:'@',data:'=',onCategoryClick:'&'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
function renderChart(){
if(!scope.data||scope.data.length===0)return;
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
if(scope.type==='category'){
var labels=scope.data.map(function(d){return d.category;});
var values=scope.data.map(function(d){return d.totalAmount;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
if(scope.onCategoryClick){
scope.$apply(function(){
scope.onCategoryClick({category:category});
});
}
}
}}});
}else if(scope.type==='trend'){
var labels=scope.data.map(function(d){return d.month;});
var values=scope.data.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}
scope.$watch('data',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('renderCategoryChart',function(event,data){
if(scope.type==='category'){
scope.data=data;
}
});
scope.$on('renderTrendChart',function(event,data){
if(scope.type==='trend'){
scope.data=data;
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();