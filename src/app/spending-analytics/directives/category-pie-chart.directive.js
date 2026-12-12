(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryPieChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><canvas id="categoryPieChart"></canvas></div>',
link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.totalAmount;});
var colors=newData.map(function(d){return d.color||'#'+Math.floor(Math.random()*16777215).toString(16);});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{data:values,backgroundColor:colors}]
},
options:{responsive:true,maintainAspectRatio:false}
});
if(typeof Hammer!=='undefined'){
var hammer=new Hammer(element.find('canvas')[0]);
hammer.on('tap',function(ev){
console.log('Chart tapped');
});
}
}
});
}
};
});
})();