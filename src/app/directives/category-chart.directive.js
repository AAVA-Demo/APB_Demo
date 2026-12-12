(function(){
'use strict';
angular.module('creditCardApp')
.directive('categoryChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',onClick:'&'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element){
scope.chartId='catChart_'+Math.random().toString(36).substr(2,9);
let chart=null;
scope.$watch('chartData',function(newData){
if(!newData||newData.length===0)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=newData.map(function(d){return d.category;});
const data=newData.map(function(d){return d.totalSpend;});
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:data,backgroundColor:colors}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=newData[index];
scope.$apply(function(){
scope.onClick({category:category});
});
}
}
}
});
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