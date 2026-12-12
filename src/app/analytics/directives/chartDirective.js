(function(){
'use strict';
angular.module('analytics.module')
.directive('chartDirective',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="analyticsChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
let chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart){
chart.destroy();
}
const chartType=scope.chartType||'pie';
const labels=newData.map(function(item){return item.category||item.month;});
const data=newData.map(function(item){return item.amount||item.totalSpend;});
chart=new Chart(ctx,{
type:chartType,
data:{
labels:labels,
datasets:[{
label:'Spending',
data:data,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=labels[index];
scope.$apply(function(){
scope.$parent.drillDownCategory(category);
});
}
}
}
});
});
}
};
});
})();